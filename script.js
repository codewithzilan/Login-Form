$(document).ready(function() {
  // Animation toggle
  $('.w_button').on('click', function() {
    $('.s_i_modal').toggleClass('s_i_modal_anim');
    $('.y_s_i_content').toggleClass('y_s_i_content_anim');
    $('.w_s_i_content').toggleClass('w_s_i_content_anim');
    $('.w_s_u_content').toggleClass('w_s_u_content_anim');
    $('.y_s_u_content').toggleClass('y_s_u_content_anim');
    return false;
  });

  // Clear inputs after clicking "Yeap dude" or "Done yeah"
  $('.y_button').on('click', function(e) {
    e.preventDefault(); // prevent page reload
    $(this).siblings('form').find('input').val(''); // clear inputs only inside that form
  });
});