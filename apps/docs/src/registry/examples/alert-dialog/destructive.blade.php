<button
  type="button"
  class="sora-button sora-button--outline sora-button--md"
  commandfor="delete-chat-{{ $chat->id }}"
  command="show-modal"
>
  Delete Chat
</button>
<dialog
  id="delete-chat-{{ $chat->id }}"
  role="alertdialog"
  aria-labelledby="delete-chat-{{ $chat->id }}-title"
  aria-describedby="delete-chat-{{ $chat->id }}-description"
  class="sora-alert-dialog__content sora-alert-dialog__content--sm"
>
  <form method="POST" action="{{ url('/chats/'.$chat->id) }}">
    @csrf
    @method('DELETE')
    <div class="sora-alert-dialog__header">
      <h2 id="delete-chat-{{ $chat->id }}-title" class="sora-alert-dialog__title">
        Delete chat?
      </h2>
      <p
        id="delete-chat-{{ $chat->id }}-description"
        class="sora-alert-dialog__description"
      >
        The messages in this chat are removed for everyone. You cannot undo this.
      </p>
    </div>
    <div class="sora-alert-dialog__footer">
      <button
        type="button"
        class="sora-alert-dialog__cancel"
        commandfor="delete-chat-{{ $chat->id }}"
        command="close"
      >
        Cancel
      </button>
      <button
        type="submit"
        class="sora-alert-dialog__action sora-alert-dialog__action--destructive"
      >
        Delete
      </button>
    </div>
  </form>
</dialog>
