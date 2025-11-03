export interface INote {
	id: string;
	title: string;
	description: string;
	color: string;
	cratedAt: string;
}

export interface IMember {
	gender: string;
	email: string;
	avatar: string;
	id: number;
	date_of_birth: string;
	first_name: string;
	last_name: string;
	location: Location;
	Phone: string;
	user: User;
	age: number;
}

export interface Location {
	postal_code: string;
	city: string;
	country: string;
}

export interface User {
	password: string;
	userid: string;
	username: string;
}

export interface ITask {
	id: string;
	title: string;
	description: string;
	isCompleted: boolean;
	createdAt: string;
	dueDate: string;
	priority: string;
	workers: Workers[];
}

export interface Workers {
	id: string;
	name: string;
	avatar: string;
}