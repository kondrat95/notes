const MOCK_TASKS = [
    { id: 12121, title: 'Flexbox (CSS)', description: "Lorem ipsum dolor sit amet, consectetur adipiscing elit, sed do eiusmod tempor", color: "green",  isFavorite: false, isVisibility: true},
    { id: 22121, title: 'Объекты (JavaScript)',description: "Lorem ipsum dolor sit amet, consectetur adipiscing elit, sed do eiusmod tempor", color: "pink", isFavorite: true, isVisibility: true},
]

const model = {
    tasks: [],

    loadFromLocalStorage() {
        const saved = localStorage.getItem('tasks');
        if (saved) {
            this.tasks = JSON.parse(saved);
            view.renderTasks(this.tasks);
        } else {
            this.tasks = [];
        }
    },

    saveToLocalStorage() {
        localStorage.setItem('tasks', JSON.stringify(this.tasks));
    },

    addTask(title, description, color) {
        const newTasks = {
            id: new Date().getTime(),
            title: title,
            description: description,
            color: color,
            isFavorite: false,
            isVisibility:true
        }
        this.tasks.unshift(newTasks)
        this.saveToLocalStorage();
        view.displayedCompleted()
        view.renderTasks(model.tasks)
        setTimeout(() => {
           view.closeCompleted()
        },3000)
    },

    deleteTask(taskId) {
        this.tasks = this.tasks.filter(task => {return task.id !== taskId })

        view.renderTasks(model.tasks)
        this.saveToLocalStorage();
    },

    likeTask(taskId) {
        const task = this.tasks.find(task => task.id === taskId);
        task.isFavorite = !task.isFavorite

        view.renderTasks(model.tasks)
        this.saveToLocalStorage();
    },

    filter(isChecked) {
        //this.filterActive = isChecked;
        this.tasks.forEach(task => {
            task.isVisibility = isChecked ? task.isFavorite : true;
        });
        view.renderTasks(model.tasks)
        this.saveToLocalStorage();
    },

}


const view = {
    init() {
        model.loadFromLocalStorage();
        this.renderTasks(model.tasks);

        const colorButtons = document.querySelectorAll('.creat-form_radio__btn');
        colorButtons.forEach(btn => {
            btn.addEventListener('click', (e) => {
                const colorId = e.currentTarget.id;
                controller.colorTask(colorId);
            });
        });

        const form = document.querySelector('form');
        const inputTitle = document.querySelector('#note-name');
        const inputDescription = document.querySelector('#note-description');
        form.addEventListener('submit', (e) => {
            e.preventDefault();
            const title = inputTitle.value;
            const description = inputDescription.value;
            const inputColor = document.querySelector('.active');
            const color = inputColor.dataset.color;

            controller.addTask(title, description, color);
        })


        const notesList = document.querySelector('.notes-list');
        notesList.addEventListener('click', (event) => {
             if (event.target.closest('.notes-element__header--like')) {
                const taskId = +event.target.closest('.notes-element').id
                 controller.likeTask(taskId);
             }
            if (event.target.closest('.notes-element__header--remove')) {
                const taskId = +event.target.closest('.notes-element').id;
                controller.deleteTask(taskId);
            }
        })


        const filterInput = document.querySelector('#checkbox-filter');
        filterInput.addEventListener('change', (e) => {
            controller.filter(e.target.checked)
        })

    },

    renderTasks(tasks) {
        const list = document.querySelector('.notes-list')
        const counter = document.querySelector('.amount-notes_number');
        const myCheckbox = document.getElementById('checkbox-filter').checked;


        let tasksHTML = ''

        tasks.forEach(task => {
            tasksHTML += `
        <li id="${task.id}" class="notes-element ${myCheckbox ?
                (task.isFavorite ? '' : 'hidden-card') :
                (task.isVisibility !== false ? '' : 'hidden-card')}">
                         <div class="notes-element__header" style="background: ${task.color}">
                            <p class="notes-element__header--title">${task.title}</p>
                            <div class="notes-element__header--btn">
                                <button class="notes-element__header--like">
                                    <img class="notes-element__header--like-img" src=${task.isFavorite ? 'assets/images/heart-active.svg' : 'assets/images/heart-inactive.svg'}>
                                </button>
                                <button class="notes-element__header--remove">
                                    <img class="notes-element__header--remove-img" src="assets/images/trash.svg">
                                </button>
                            </div>
                        </div>
                        <div class="notes-element__main">
                            <p class="notes-element__main--text">${task.description}</p>
                        </div>
        </li>
      `
        })


        list.innerHTML = tasksHTML


        const numberNotes = document.querySelector('#number-notes');
        const li = document.querySelectorAll('.notes-element');
        const numberNul = document.querySelector('.message-notElement')
        const number_ = []
        li.forEach(note => {
            if (!note.classList.contains('hidden-card')) {
                number_.push(note)
            }
        })
        numberNotes.textContent = number_.length

        if (number_.length === 0) {
            numberNul.classList.add('message-noElementOpen')
        } else if (number_.length >= 0) {
            numberNul.classList.remove('message-noElementOpen')
        }
    },

    

    displayedCompleted(){
        const completed = document.querySelector('.completed')
        completed.classList.add('displayed')
    },
    closeCompleted() {
        const completed = document.querySelector('.completed')
        completed.classList.remove('displayed')
    },

    displayedErrorTitle(){
        const error = document.querySelector('.error-title')
        const titleInput = document.querySelector('#note-name');
        error.classList.add('displayed')
        titleInput.classList.add('border-input')
    },

    closeErrorTitle(){
        const error = document.querySelector('.error-title')
        const titleInput = document.querySelector('#note-name');
        error.classList.remove('displayed')
        titleInput.classList.remove('border-input')
    },

    displayedErrorDescription(){
        const error = document.querySelector('.error-description')
        const descriptionInput = document.querySelector('#note-description');
        error.classList.add('displayed')
        descriptionInput.classList.add('border-input')
    },

    closeErrorDescription(){
        const error = document.querySelector('.error-description')
        const descriptionInput = document.querySelector('#note-description');
        error.classList.remove('displayed')
        descriptionInput.classList.remove('border-input')
    },


}

const controller = {
    addTask(title, description, color) {
        const maxSymbolTitle = 50;
        const maxSymbolDescription = 200;
        const inputTitle = document.querySelector('#note-name');
        const inputDescription = document.querySelector('#note-description');
        const colorDefault = document.getElementById('1').id;
        if (title.length <= maxSymbolTitle && description.length <= maxSymbolDescription ) {
            model.addTask(title, description, color);
            inputTitle.value = '';
            inputDescription.value = '';
            this.colorTask(colorDefault)
        } else if (title.length > maxSymbolTitle) {
            view.displayedErrorTitle()
            setTimeout(() => {
                view.closeErrorTitle()
            },3000)
        } else if (description.length > maxSymbolDescription) {
            view.displayedErrorDescription()
            setTimeout(() => {
                view.closeErrorDescription()
            },3000)
        }

    },

    colorTask(colorId) {
        const button = document.getElementById(colorId);
        const buttonsList = document.querySelectorAll('.creat-form_radio__btn')
        buttonsList.forEach(button => {
            button.classList.remove('active');
        })
        button.classList.add('active');
    },

    deleteTask(taskId) {
        model.deleteTask(taskId);
    },

    likeTask(taskId) {
        model.likeTask(taskId);
    },

    filter(isChecked){
        model.filter(isChecked);
    },


};



view.init()


