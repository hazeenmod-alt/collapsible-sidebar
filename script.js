console.log('Script loaded successfully!');

document.addEventListener('DOMContentLoaded', function () {

    var sidebar = document.querySelector('.sidebar');
    var toggleSidebar = document.querySelector('#toggleSidebar');
    var closeSidebar = document.querySelector('#closeSidebar');

    toggleSidebar.addEventListener('click', function () {
        sidebar.classList.toggle('active');
    })

    closeSidebar.addEventListener('click', function () {
        sidebar.classList.remove('active');
    })
});