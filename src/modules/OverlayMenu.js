class OverlayMenu {
  selectors = {
    root: '[data-js-overlay-menu]',
    dialog: '[data-js-overlay-menu-dialog]',
    burgerButton: '[data-js-overlay-menu-burger-button]',
  }

  stateClasses = {
    isActive: 'is-active',
    isLock: 'is-lock',
  }

  constructor() {
    // Initialize elements
    this.rootElement = document.querySelector(this.selectors.root)
    this.dialogElement = this.rootElement.querySelector(this.selectors.dialog)
    this.burgerButtonElement = this.rootElement.querySelector(this.selectors.burgerButton)
    // Bind events
    this.bindEvents()
  }

  // Event Handlers - обработчик события нажатия на кнопку бургер меню
  onBurgerButtonClick = () => {
    // переключаем классы активности и блокировки скролла
    this.burgerButtonElement.classList.toggle(this.stateClasses.isActive)
    // переключаем состояние диалога меню (открыт/закрыт) и блокировку скролла страницы dom API свойство open для <dialog>
    this.dialogElement.open = !this.dialogElement.open
    document.documentElement.classList.toggle(this.stateClasses.isLock)
  }

  bindEvents() {
    this.burgerButtonElement.addEventListener('click', this.onBurgerButtonClick)
  }
}

export default OverlayMenu
