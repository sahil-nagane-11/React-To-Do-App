import styleItem from './todoItem.module.css'
const ToDoHead = ()=>{
    return (
      <div >
        <h1 className={`${styleItem['heading']}`}> ToDo App</h1>
      </div>
    );
}

export default ToDoHead;