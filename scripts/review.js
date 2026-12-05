let reviewCount = Number(localStorage.getItem("productReviewCount")) || 0;
reviewCount += 1;
localStorage.setItem("productReviewCount", reviewCount);

document.querySelector("#review-count").textContent = reviewCount;

document.querySelector("#current-year").textContent = new Date().getFullYear();
document.querySelector("#last-modified").textContent = `Last Modification: ${document.lastModified}`;