function openMenu(event, menuName) {
  const x = document.getElementsByClassName("menu");
  for (let i = 0; i < x.length; i++) {
    x[i].style.display = "none";
  }

  const tablinks = document.getElementsByClassName("tablink");
  for (let i = 0; i < tablinks.length; i++) {
    tablinks[i].classList.remove("active-tab");
  }

  document.getElementById(menuName).style.display = "block";
  event.currentTarget.classList.add("active-tab");
}

// Auto open Pizza by default
document.getElementById("mainLink").click();
