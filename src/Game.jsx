import { useState, useEffect } from 'react'
import styles from './game.module.css'
import FieldContainer from './Field.jsx';
import InformationContainer from './Information.jsx';
import store from './store'; // импорт хранилища


function Game () {

    //создаем локальное состояние
    const [state, setState] = useState(store.getState());

    //в useEffect подписка и обновление состояния
    useEffect(() => {
        const unsubscribe = store.subscribe(() => {
            setState(store.getState()); // обновляем локальное состояние на основе store
        });
        return () => {
            unsubscribe();//отписка при размонтировании
        };

    }, []);

    // деструктуризация данных из состояния
    const { field, currentPlayer, isGameEnded, isDraw } = state;


    // обработчик клика по ячейке
    const handleCellClick = (index) => {
        if (field[index] !== '' || isGameEnded) return; // если ячейка уже занята или игра закончена - ничего не делаем

        const newField = [...field]; //копия массива
        newField[index] = currentPlayer; // записываем текущего игрока в выбранную ячейку

        store.dispatch({ type: 'SET_FIELD', payload: newField })  // обновляем состояние поля в хранилище
        checkGameStatus(newField); //проверяем есть-ли победитель, или ничья
    };

    // функция для проверки победителя или ничьи
    const checkGameStatus = (newField) => {
        const WIN_PATTERNS = [
            [0,1,2], [3,4,5], [6,7,8], // горизонталь
            [0,3,6], [1,4,7], [2,5,8], // вертикаль
            [0,4,8], [2,4,6]          // диагональ
        ];

    //Победитель
    const winner = WIN_PATTERNS.some(item => item.every(index => newField[index] === currentPlayer)); //возвращает true, если все элементы newField[index] равены currentPlayer

    //обновляем состояние isGameEnded, если есть победитель
    if (winner) {
        store.dispatch({ type: 'SET_IS_GAME_ENDED', payload: true});
        return;
    }

    //ничья
    const isFull = newField.every(cell => cell !== ''); //если каждая ячейка заполнена

    if (isFull) {
        // установка статуса ничьей и завершения игры
        store.dispatch({ type: 'SET_IS_DRAW', payload: true});
        store.dispatch({ type: 'SET_IS_GAME_ENDED', payload: true});
        return;
    }

        //переключаем текущего игрока на другого при каждом ходе
        const nextPlayer = currentPlayer === 'X' ? '0' : 'X';
        store.dispatch({ type: 'SET_CURRENT_PLAYER', payload: nextPlayer });
    }


    //функция, чтобы начать игру заново
    const handleReset = () => {
         store.dispatch({ type: 'RESTART_GAME' });
    };


    return (
        <>
            <div className={styles.btnCover}><button className={styles.btn} onClick={handleReset}>Начать заново</button></div>
            <InformationContainer
                currentPlayer={currentPlayer}
                isDraw={isDraw}
                isGameEnded={isGameEnded}/>
            <FieldContainer
                field={field}
                onCellClick={handleCellClick}/>
        </>
    )

}

export default Game
