$(document).ready(function () {

  // ── Star on To Do items ─────
  $(document).on('click', '.fa-star', function () {
    $(this)
      .toggleClass('fa-solid fa-regular star-filled star-empty');
  });

});