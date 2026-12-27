<div style="display: flex; align-items: center; gap: 0.5rem">
  <label class="sora-checkbox">
    <input
      type="checkbox"
      id="terms"
      name="terms"
      value="1"
      class="sora-checkbox__input"
      @checked(old('terms'))
    >
    <span class="sora-checkbox__box" aria-hidden="true"></span>
  </label>
  <label class="sora-label" for="terms">Accept terms and conditions</label>
</div>
