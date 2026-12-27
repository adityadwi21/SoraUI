<div style="display: flex; align-items: center; gap: 0.75rem">
  {{-- Sent when the switch is off, because a browser leaves it out then --}}
  <input type="hidden" name="notifications" value="0">
  <input
    type="checkbox"
    role="switch"
    class="sora-switch"
    id="notifications"
    name="notifications"
    value="1"
    @checked(old('notifications', $user->notifications))
  >
  <label class="sora-label" for="notifications">Enable Email Notifications</label>
</div>
