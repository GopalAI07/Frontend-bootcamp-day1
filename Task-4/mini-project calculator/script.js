const cal_input = document.getElementById('cal-input');

function appendValue(value) {
        
        cal_input.value += value;
}
function calculate() {
        try {
            cal_input.value = eval(cal_input.value);
        } catch {
            cal_input.value = 'Error';
        }
 }

function cleardisplay(){
    console.log('clear')
        cal_input.value ='';
    }

