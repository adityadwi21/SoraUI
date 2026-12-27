<button
  type="button"
  class="sora-button sora-button--outline sora-button--md"
  commandfor="edit-profile"
  command="show-modal"
>
  Edit profile
</button>
<dialog
  id="edit-profile"
  aria-labelledby="edit-profile-title"
  aria-describedby="edit-profile-description"
  class="sora-dialog__content"
  closedby="any"
>
  <form method="POST" action="{{ url('/profile') }}">
    @csrf
    @method('PUT')
    <div class="sora-dialog__header">
      <h2 id="edit-profile-title" class="sora-dialog__title">Edit profile</h2>
      <p id="edit-profile-description" class="sora-dialog__description">
        Other members see this name.
      </p>
    </div>
    <div style="display: grid; gap: 0.5rem">
      <label class="sora-label" for="profile-name">Name</label>
      <input
        class="sora-input sora-input--md"
        id="profile-name"
        name="name"
        value="{{ old('name', $user->name) }}"
        required
      >
    </div>
    <div class="sora-dialog__footer">
      <button
        type="button"
        class="sora-button sora-button--outline sora-button--md"
        commandfor="edit-profile"
        command="close"
      >
        Cancel
      </button>
      <button type="submit" class="sora-button sora-button--primary sora-button--md">
        Save
      </button>
    </div>
  </form>
</dialog>
