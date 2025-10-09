//hien size da chon
document.addEventListener('DOMContentLoaded', () => {
    const buttons = document.querySelectorAll('.size-options button');
    const output = document.getElementById('selectedSize');
    buttons.forEach(button => {
        button.addEventListener('click', () => {
            //bo active all button
            buttons.forEach(btn => btn.classList.remove('active'));
            // add active cho nut vua chon
            button.classList.add('active');
            output.innerText = button.innerText;
        });
    });
});


//dung de cho popup bat va tat khi click vao
document.addEventListener('DOMContentLoaded', () => {
    const detailsLink = document.getElementById('detailsLink');
    const popup = document.getElementById('popupBox');
    const overlay = document.getElementById('overlay');
    const closeBtn = document.getElementById('closePopup');

    detailsLink.addEventListener('click', () => {
        popup.style.display = 'block';
        overlay.style.display = 'block';
    });

    closeBtn.addEventListener('click', () => {
        popup.style.display = 'none';
        overlay.style.display = 'none';
    });

    overlay.addEventListener('click', () => {
        popup.style.display = 'none';
        overlay.style.display = 'none';
    });
});

// Dung cho phan hinh anh khi re chuot hoac click chon mau
document.addEventListener('DOMContentLoaded', () => {
    const colorImages = document.querySelectorAll('.colors img');
    const mainImage = document.getElementById('mainImage');
    const thumbnailList = document.getElementById('thumbnailList');
    const colorLabel = document.getElementById('selectedColor');

    let selectedImage = null;   
    let selectedColor = null;

    // Ham cap nhat danh sach thumbnail
    function updateThumbnails(img) {
        const thumbs = JSON.parse(img.dataset.thumbnails);
        thumbnailList.innerHTML = '';
        thumbs.forEach(src => {
            const thumb = document.createElement('img');
            thumb.src = src;
            thumb.addEventListener('click', () => {
                mainImage.src = src;
            });
            thumbnailList.appendChild(thumb);
        });
    }

    // Ham chon mau chinh thuc
    function selectColor(img) {
        colorImages.forEach(i => i.classList.remove('active'));
        img.classList.add('active');
        selectedImage = img;
        selectedColor = img.dataset.color;
        colorLabel.innerText = selectedColor;
        mainImage.src = img.dataset.main;
        updateThumbnails(img);
    }

    // Xu ly hover va click
    colorImages.forEach(img => {
        img.addEventListener('mouseover', () => {
            mainImage.src = img.dataset.main;
            colorLabel.innerText = img.dataset.color;
        });

        img.addEventListener('mouseout', () => {
            // Khi roi chuot, neu co mau da chon thi quay lai mau do
            if (selectedImage) {
                mainImage.src = selectedImage.dataset.main;
                colorLabel.innerText = selectedColor;
            } else {
                // Neu chua chon mau nao (truong hop load trang) thi quay lai Purple
                const defaultImg = Array.from(colorImages).find(i => i.dataset.color === "Purple");
                if (defaultImg) {
                    mainImage.src = defaultImg.dataset.main;
                    colorLabel.innerText = "Purple";
                }
            }
        });

        img.addEventListener('click', () => {
            selectColor(img);
        });
    });

    // Khi load trang auto chon mau purple lam mac dinh
    const defaultImg = Array.from(colorImages).find(img => img.dataset.color === "Purple");
    if (defaultImg) {
        selectColor(defaultImg);
    }
});


// Popup cho Size Chart
document.addEventListener('DOMContentLoaded', () => {
    const sizeChartLink = document.getElementById('sizeChartLink');
    const sizeChartPopup = document.getElementById('sizeChartPopup');
    const overlay = document.getElementById('overlay');
    const closeSizeChart = document.getElementById('closeSizeChart');

    sizeChartLink.addEventListener('click', () => {
        sizeChartPopup.style.display = 'block';
        overlay.style.display = 'block';
    });

    closeSizeChart.addEventListener('click', () => {
        sizeChartPopup.style.display = 'none';
        overlay.style.display = 'none';
    });

    overlay.addEventListener('click', () => {
        sizeChartPopup.style.display = 'none';
        overlay.style.display = 'none';
    });
});

//Popup cho Cart
function toggleCartPopup() {
    const popup = document.getElementById("cartPopup");
    popup.style.display = (popup.style.display === "block") ? "none" : "block";
}