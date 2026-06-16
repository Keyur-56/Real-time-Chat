import express from 'express';

import { addUser, getUsers } from '../controller/user-controller.js';
import { newConvers, getConvers } from '../controller/convers-controller.js';
import { getMessage, newMessage } from '../controller/message-controller.js';

const route = express.Router();

route.post('/add', addUser);
route.get('/users', getUsers);

route.post('/conversation/add', newConvers);
route.post('/conversation/get', getConvers);

route.post('/message/add', newMessage);
route.get('/message/get/:id', getMessage);


export default route;

