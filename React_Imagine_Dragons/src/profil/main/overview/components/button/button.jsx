import React, { useState } from 'react';
import btnActivePencil from './pencil-active.png';
import btnNonActivePencil from './pencil.png';

export const BtnToggle2 = ({ onToggle }) => {
    const [clicked, setClicked] = useState(false);

    const Click = () => {
        setClicked(prev => !prev);
        if (onToggle) onToggle();
    };

    return (
        <div>
            <button onClick={Click}>
                <img
                    className="w-[15px]"
                    src={clicked ? btnActivePencil : btnNonActivePencil}
                    alt={clicked ? 'active' : 'non-active'}
                />
            </button>
        </div>
    );
};
