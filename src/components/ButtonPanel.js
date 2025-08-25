// src/components/ButtonPanel.js
import React from 'react';
import Button from './Button';

function ButtonPanel({ onButtonClick }) {
    const buttons = [
        '7', '8', '9', '/',
        '4', '5', '6', '*',
        '1', '2', '3', '-',
        '0', '.', 'C', '+',
        '='
    ];

    return (
        <div className="buttons">
            {buttons.map((btn, index) => (
                <Button key={index} label={btn} onClick={onButtonClick} />
            ))}
        </div>
    );
}

export default ButtonPanel;
