import assert from 'node:assert/strict';
import test from 'node:test';
import { CAMERA_BOOKMARKS, resolveCameraBookmarkIndex, resolveCameraBookmarkIndexFromSearch } from './cameraBookmarks.js';

test('resolveCameraBookmarkIndex supports digit code and key events', () => {
  assert.equal(CAMERA_BOOKMARKS.length, 6);
  assert.equal(resolveCameraBookmarkIndex({ code: 'Digit1' }), 0);
  assert.equal(resolveCameraBookmarkIndex({ code: 'Digit6' }), 5);
  assert.equal(resolveCameraBookmarkIndex({ key: '1' }), 0);
  assert.equal(resolveCameraBookmarkIndex({ key: '6' }), 5);
  assert.equal(resolveCameraBookmarkIndex({ code: 'KeyW', key: 'w' }), undefined);
  assert.equal(resolveCameraBookmarkIndex({ key: '7' }), undefined);
  assert.equal(resolveCameraBookmarkIndex(null), undefined);
});

test('resolveCameraBookmarkIndexFromSearch supports QA bookmark URLs', () => {
  assert.equal(resolveCameraBookmarkIndexFromSearch('?devBookmark=1'), 0);
  assert.equal(resolveCameraBookmarkIndexFromSearch('?showStaticColliders=1&devBookmark=6'), 5);
  assert.equal(resolveCameraBookmarkIndexFromSearch('?devBookmark=0'), undefined);
  assert.equal(resolveCameraBookmarkIndexFromSearch('?devBookmark=7'), undefined);
  assert.equal(resolveCameraBookmarkIndexFromSearch('?devBookmark=station'), undefined);
  assert.equal(resolveCameraBookmarkIndexFromSearch(''), undefined);
});
