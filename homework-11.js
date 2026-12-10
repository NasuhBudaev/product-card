// Обращение к тегу формы в котором лежит инпут и кнопка
const emailForm = document.querySelector('#footer__subscribe-form')
// Обращение конкретно к тегу инпута
const emailInput = document.querySelector('#email-input')

emailForm.addEventListener('submit', (event) => {
  event.preventDefault()       // Отменяет обновление страницы при нажатии на кнопку
  
  if (!emailInput.checkValidity()) { // Если НЕ прошло валидацию
    alert("Ведите корректный email") // Этот alert тут считай рофла ради, ибо сначала будет показываться
   // результат работы checkValidity в связке с type=email в HTML, но оно все равно тут на всякий случай
    return;
  }

  console.log({email: emailInput.value});
  emailForm.reset(); // нужен для сброса всех полей внутри формы - сотрет введеное слово в поле после отправки
})

let user = null;

const registrationButton = document.querySelector('.registration-button')
const modalWindow = document.querySelector('.modal') 
const closeModalButton = document.querySelector('.close-modal')
const overlay = document.querySelector('.overlay')
const registrationForm = document.getElementById('registration-form')

function addModalShowed() {
  modalWindow.classList.add('modal-showed')
  closeModalButton.classList.add('modal-showed')
  overlay.classList.add('modal-showed')
}

function removeModalShowed() {
  modalWindow.classList.remove('modal-showed')
  closeModalButton.classList.remove('modal-showed')
  overlay.classList.remove('modal-showed')
}

registrationButton.addEventListener('click', addModalShowed)
closeModalButton.addEventListener('click', removeModalShowed)
overlay.addEventListener('click', removeModalShowed)

registrationForm.addEventListener('submit', (event) => {
  event.preventDefault()
  const formData = new FormData(registrationForm);
  const data = Object.fromEntries(formData.entries());

  if (!registrationForm.checkValidity()) {
    alert("Регистрация отклонена: проверьте корректность заполнения полей");
    return;
  }

  if (data.password !== data.confirmPassword) {
    alert("Регистрация отклонена: пароли не совпадают");
    return;
  }

  delete data.confirmPassword; // Удаляем поле confirmPassword из объекта данных, так как оно не нужно для дальнейшей обработки
  
  user = {
    ...data,
    createOn: new Date(),
  };
  registrationForm.reset();
  console.log(user);
  removeModalShowed();
})