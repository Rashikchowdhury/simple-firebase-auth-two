import React from 'react';
import Home from '../Home/Home';
import { Outlet } from 'react-router';

const Root = () => {
    return (
        <div>
            <Outlet></Outlet>
        </div>
    );
};

export default Root;