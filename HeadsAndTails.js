#!/usr/bin/env node
const fs = require('fs');
const path = require('path');
const readline = require('readline');

function coinGame(logFilePath) {
    const rl = readline.createInterface({
        input: process.stdin,
        output: process.stdout
    });

    // Проверяем и создаем файл логов, если его нет
    if (!fs.existsSync(logFilePath)) {
        fs.writeFileSync(logFilePath, JSON.stringify([]));
    }

    function playGame() {
        const secret = Math.floor(Math.random() * 2) + 1; // 1 или 2
        const correctAnswer = secret === 1 ? 'орёл' : 'решка';

        rl.question('Угадайте: орёл или решка? (введите "орёл" или "решка"): ', (answer) => {
            const normalizedAnswer = answer.toLowerCase().trim();
            let result = '';

            if (normalizedAnswer !== 'орёл' && normalizedAnswer !== 'решка') {
                console.log('Пожалуйста, введите "орёл" или "решка"');
                playGame();
                return;
            }

            const isWin = (normalizedAnswer === correctAnswer);
            if (isWin) {
                console.log('Поздравляем! Вы угадали!');
                result = 'win';
            } else {
                console.log(`К сожалению, вы не угадали. Правильный ответ: ${correctAnswer}`);
                result = 'lose';
            }

            // Логируем результат
            const logData = JSON.parse(fs.readFileSync(logFilePath));
            logData.push({
                timestamp: new Date().toISOString(),
                userChoice: normalizedAnswer,
                correctAnswer: correctAnswer,
                result: result
            });
            fs.writeFileSync(logFilePath, JSON.stringify(logData, null, 2));

            rl.question('Хотите сыграть ещё раз? (да/нет): ', (playAgain) => {
                if (playAgain.toLowerCase().trim() === 'да') {
                    playGame();
                } else {
                    console.log('Спасибо за игру! До свидания!');
                    rl.close();
                }
            });
        });
    }

    console.log('Добро пожаловать в игру "Орёл или решка"!');
    playGame();
}

// Использование:
const logFile = path.join(__dirname, 'game_logs.json');
coinGame(logFile);