document.addEventListener("DOMContentLoaded", () => {

  const startGift = document.getElementById("startGift");
  const secondGift = document.getElementById("secondGift");
  const treeVideo = document.getElementById("treeVideo");
  const sisterPic = document.getElementById("sisterPic");
  const textBox = document.getElementById("textBox");
  const textLines = textBox.querySelectorAll("p");

  // Initial hide
  secondGift.style.display = "none";
  sisterPic.style.display = "none";
  textBox.style.display = "none";
  treeVideo.style.display = "none";

  textLines.forEach(line => line.style.display = "none");

  // STEP 1: Start gift click
  startGift.addEventListener("click", () => {
    startGift.classList.add("fall");

    setTimeout(() => {
      startGift.style.display = "none";

      // STEP 2: Play tree video
      treeVideo.style.display = "block";
      treeVideo.play();

    }, 900);
  });

  // STEP 3: After video ends
  treeVideo.addEventListener("ended", () => {

    // STEP 4: Show second gift
    secondGift.style.display = "block";

    setTimeout(() => {
      // STEP 5: Gift disappears
      secondGift.style.display = "none";

      // STEP 6: Show sister pic
      sisterPic.style.display = "block";

      // STEP 7: Show text line by line
      textBox.style.display = "block";
      showText();

    }, 1200);
  });

  // TEXT APPEAR LINE BY LINE
  function showText() {
    let i = 0;
    const interval = setInterval(() => {
      if (i < textLines.length) {
        textLines[i].style.display = "block";
        i++;
      } else {
        clearInterval(interval);
      }
    }, 900);
  }

});
