const composer = document.querySelector('#composer');
const composerHeading = document.querySelector('#composer-heading');
const submitPost = document.querySelector('#submit-post');
const cancelEdit = document.querySelector('#cancel-edit');
const status = document.querySelector('#status');
const feed = document.querySelector('#feed');
const postTemplate = document.querySelector('#post-template');
let editingId = null;

async function api(path, method = 'GET', body) {
  const options = { method };
  if (body !== undefined) {
    options.headers = { 'Content-Type': 'application/json' };
    options.body = JSON.stringify(body);
  }
  const response = await fetch(path, options);
  if (response.status === 204) return;
  const data = await response.json();
  if (!response.ok) throw new Error(data.error ?? `Request failed (${response.status}).`);
  return data;
}

function announce(message, isError = false) {
  status.textContent = message;
  status.toggleAttribute('data-error', isError);
}

async function run(button, action) {
  button.disabled = true;
  try {
    await action();
  } catch (error) {
    announce(error.message, true);
  } finally {
    button.disabled = false;
  }
}

function resetComposer() {
  editingId = null;
  composer.reset();
  composerHeading.textContent = 'New post';
  submitPost.textContent = 'Publish post';
  cancelEdit.hidden = true;
}

function renderComments(list, comments) {
  list.replaceChildren();
  for (const comment of comments) {
    const item = document.createElement('li');
    item.textContent = comment.content;
    list.append(item);
  }
  if (!comments.length) {
    const item = document.createElement('li');
    item.className = 'muted';
    item.textContent = 'No comments yet.';
    list.append(item);
  }
}

function renderPost(post) {
  const card = postTemplate.content.firstElementChild.cloneNode(true);
  const postPath = `/posts/${post.id}`;
  const commentsPath = `${postPath}/comments`;
  const edit = card.querySelector('.edit');
  const remove = card.querySelector('.delete');
  const commentForm = card.querySelector('.comment-form');
  const commentList = card.querySelector('.comment-list');

  card.querySelector('.post-title').textContent = post.title || `Post #${post.id}`;
  card.querySelector('.post-content').textContent = post.content;
  renderComments(commentList, post.comments);

  edit.addEventListener('click', () => run(edit, async () => {
    const current = await api(postPath);
    editingId = current.id;
    composer.elements.title.value = current.title;
    composer.elements.content.value = current.content;
    composerHeading.textContent = `Edit post #${current.id}`;
    submitPost.textContent = 'Save changes';
    cancelEdit.hidden = false;
    composer.elements.content.focus();
  }));

  remove.addEventListener('click', () => run(remove, async () => {
    await api(postPath, 'DELETE');
    if (editingId === post.id) resetComposer();
    await loadFeed();
    announce('Post deleted.');
  }));

  commentForm.addEventListener('submit', event => {
    event.preventDefault();
    run(commentForm.querySelector('button'), async () => {
      await api(commentsPath, 'POST', { content: commentForm.elements.content.value });
      commentForm.reset();
      renderComments(commentList, await api(commentsPath));
      announce('Comment added.');
    });
  });
  return card;
}

async function loadFeed() {
  const posts = await api('/posts');
  feed.replaceChildren(...posts.reverse().map(renderPost));
  if (!posts.length) {
    const empty = document.createElement('p');
    empty.className = 'empty';
    empty.textContent = 'No posts yet.';
    feed.append(empty);
  }
}

composer.addEventListener('submit', event => {
  event.preventDefault();
  run(submitPost, async () => {
    const isEditing = editingId !== null;
    const payload = {
      title: composer.elements.title.value,
      content: composer.elements.content.value,
    };
    await api(isEditing ? `/posts/${editingId}` : '/posts', isEditing ? 'PUT' : 'POST', payload);
    resetComposer();
    await loadFeed();
    announce(isEditing ? 'Post updated.' : 'Post published.');
  });
});

cancelEdit.addEventListener('click', resetComposer);
loadFeed().catch(error => announce(error.message, true));
