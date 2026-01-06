//Состояние игры
const initialState = {
    field: Array(9).fill(''),
    currentPlayer: 'X',
    isGameEnded: false,
    isDraw: false,

};

//редьюсер - функция, обновляющая состояние
function reducer (state = initialState, action) {
switch (action.type) {
    case 'SET_CURRENT_PLAYER':     //обновляем текущего игрока
        return {
        ...state,
        currentPlayer: action.payload,
        };
    case 'SET_FIELD':             //обновляем массив поля
        return {
        ...state,
        field: action.payload,
        };
        case 'SET_IS_GAME_ENDED':  //установка статуса завершения игры
        return {
        ...state,
        isGameEnded: action.payload,
        };
    case 'SET_IS_DRAW':     // установка статуса ничьи
        return {
        ...state,
        isDraw: action.payload,
        };
    case 'RESTART_GAME':    // сброс игры к начальному состоянию
        return initialState;
    default:
        return state;        // возвращаем текущее состояние
    }
};


export default reducer;
