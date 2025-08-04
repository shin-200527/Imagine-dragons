import React, { useState } from 'react';
import btnActivePencil from './pencil-active.png';
import btnNonPencil from './pencil.png';

export const BtnToggle = () => {
    const [clicked, setClicked] = useState(false);

    return (
        <div className=''>
            <button className='' onClick={() => setClicked(!clicked)}>
                <img className='w-[25px]'
                    src={clicked ? btnActivePencil : btnNonPencil}
                    alt={clicked ? 'active' : 'non-active'}
                />
            </button>
        </div>
    );
};
