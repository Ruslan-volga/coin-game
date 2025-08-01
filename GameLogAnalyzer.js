#!/usr/bin/env node
const fs = require('fs');
const path = require('path');

function analyzeGameLogs(logFilePath) {
    try {
        if (!fs.existsSync(logFilePath)) {
            console.error('Файл логов не найден!');
            return;
        }

        const logData = JSON.parse(fs.readFileSync(logFilePath));
        
        if (!Array.isArray(logData)) {
            console.error('Неверный формат логов!');
            return;
        }

        const totalGames = logData.length;
        const wins = logData.filter(game => game.result === 'win').length;
        const loses = totalGames - wins;
        const winPercentage = totalGames > 0 ? (wins / totalGames * 100).toFixed(2) : 0;

        console.log('Результаты анализа игровых логов:');
        console.log(`- Общее количество партий: ${totalGames}`);
        console.log(`- Количество выигранных партий: ${wins}`);
        console.log(`- Количество проигранных партий: ${loses}`);
        console.log(`- Процент выигранных партий: ${winPercentage}%`);

    } catch (error) {
        console.error('Ошибка при анализе логов:', error.message);
    }
}

// Использование:
const logFile = path.join(__dirname, 'game_logs.json');
analyzeGameLogs(logFile);