window.addEventListener('error', (event) => {
  const errDiv = document.createElement('div');
  errDiv.style.cssText = 'position:fixed;top:0;left:0;right:0;background:red;color:white;padding:20px;z-index:9999;font-size:16px;white-space:pre-wrap;';
  errDiv.textContent = 'Global error: ' + event.message + '\n' + event.filename + ':' + event.lineno;
  document.body.appendChild(errDiv);
});
window.addEventListener('unhandledrejection', (event) => {
  const errDiv = document.createElement('div');
  errDiv.style.cssText = 'position:fixed;top:0;left:0;right:0;background:red;color:white;padding:20px;z-index:9999;font-size:16px;white-space:pre-wrap;';
  errDiv.textContent = 'Unhandled promise rejection: ' + event.reason;
  document.body.appendChild(errDiv);
});
