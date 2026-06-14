let normalcount = 0
let debouncecount = 0

const normalinput = document.getElementById("normal")
const debouncedinput = document.getElementById("debounced")
const debouncedcountE1 = document.getElementById("debouncedCount")
const normalcountE1 = document.getElementById("normalCount")

normalinput.addEventListener("input", function() {
    normalcount++
    normalcountE1.textContent = normalcount
    console.log("normal search:", this.value)

});

const debouncedSearch = _.debounce(function (value) {
    debouncecount++
    debouncedcountE1.textContent = debouncecount
    console.log("debounced search:", value)
}, 500);

debouncedinput.addEventListener("input", function() {
    debouncedSearch(this.value)
});