(() => {
  const basic=document.getElementById("basicCheckbox");
  const premium=document.getElementById("premiumCheckbox");
  const basicStatus=document.getElementById("basicStatus");
  const premiumStatus=document.getElementById("premiumStatus");

  basic.addEventListener("change",()=>{
    basicStatus.textContent=basic.checked
      ?"Stay Signed In is enabled."
      :"Stay Signed In is disabled.";
  });

  premium.addEventListener("change",()=>{
    premiumStatus.textContent=premium.checked
      ?"Keep Me Logged In is enabled."
      :"Keep Me Logged In is disabled.";
  });
})();
