CREATE DATABASE InnovaLink;

USE InnovaLink;


CREATE TABLE IF NOT EXISTS Emprendedor(
	IDEmprendedor INT PRIMARY KEY AUTO_INCREMENT,
	Nombre VARCHAR(100),
	FechaRegistro DATE,
	Contrasena VARCHAR(50),
	idRol INT DEFAULT 1
);

CREATE TABLE IF NOT EXISTS Usuario(
	IDUsuario INT PRIMARY KEY AUTO_INCREMENT,
	Nombre VARCHAR(100),
	FechaRegistro DATE,
	Contrasena VARCHAR(50),
	idRol INT DEFAULT 2
);

CREATE TABLE IF NOT EXISTS Mensaje(
	IDMensaje INT PRIMARY KEY AUTO_INCREMENT,
	Cuerpo VARCHAR(250)
);

CREATE TABLE IF NOT EXISTS Perfil(
	IDPerfil INT PRIMARY KEY AUTO_INCREMENT,
	Telefono INT,
	Email VARCHAR(100),
	Rubro VARCHAR(75),
	NombreEmprendimiento VARCHAR(100)
);

CREATE TABLE IF NOT EXISTS Notificaciones(
	IDNotificacion INT PRIMARY KEY AUTO_INCREMENT,
	Descripcion VARCHAR(100),
	Fecha DATE
); 

CREATE TABLE IF NOT EXISTS Logs(
	IDLog INT PRIMARY KEY AUTO_INCREMENT,
	Descripcion Varchar(100),
	NombreProcedure VARCHAR(100),
	fecha date
);

CREATE TABLE IF NOT EXISTS Gravedad(
	IDGravedad INT PRIMARY KEY AUTO_INCREMENT,
	Descripcion VARCHAR(150),
	Valor int
);

CREATE TABLE IF NOT EXISTS LogsGravedad(
	IDLog INT,
	IDGravedad INT,
	PRIMARY KEY(IDLog, IDGravedad),
	CONSTRAINT FK_LogsGravedad_Log FOREIGN KEY(IDLog) REFERENCES Logs(IDLog),
	CONSTRAINT FK_LogsGravedad_Grav FOREIGN KEY(IDGravedad) REFERENCES Gravedad(IDGravedad)
);

CREATE TABLE IF NOT EXISTS LogsUsuario(
	IDLog INT,
	IDUsuario INT,
	PRIMARY KEY(IDLog, IDUsuario),
	CONSTRAINT FK_LogsUsuario_Log FOREIGN KEY(IDLog) REFERENCES Logs(IDLog),
	CONSTRAINT FK_LogsUsuario_Grav FOREIGN KEY(IDUsuario) REFERENCES Usuario(IDUsuario)
);

CREATE TABLE IF NOT EXISTS LogsEmprendedor(
	IDLog INT,
	IDEmprendedor INT,
	PRIMARY KEY(IDLog, IDEmprendedor),
	CONSTRAINT FK_LogsEmprendedor_Log FOREIGN KEY(IDLog) REFERENCES Logs(IDLog),
	CONSTRAINT FK_LogsEmprendedor_Grav FOREIGN KEY(IDEmprendedor) REFERENCES Emprendedor(IDEmprendedor)
);

CREATE TABLE IF NOT EXISTS  PerfilEmprendedor(
	IDPerfil INT,
	IDEmprendedor INT,
	PRIMARY KEY(IDPerfil,IDEmprendedor),
	CONSTRAINT FK_PerfilEmprendedor_Perfil FOREIGN KEY(IDPerfil) REFERENCES Perfil(IDPerfil),
	CONSTRAINT FK_PerfilEmprendedor_Emprendedor FOREIGN KEY(IDEmprendedor) REFERENCES Emprendedor(IDEmprendedor)
);

CREATE TABLE IF NOT EXISTS EmprendedorMensaje(
	IDEmprendedor int,
	IDMensaje int,
	PRIMARY KEY(IDEmprendedor, IDMensaje),
	CONSTRAINT FK_EmprendedorMensaje_Emprendedor FOREIGN KEY(IDEmprendedor) REFERENCES Emprendedor(IDEmprendedor),
	CONSTRAINT FK_EmprendedorMensaje_Mensaje FOREIGN KEY(IDMensaje) REFERENCES Mensaje(IDMensaje)
);

CREATE TABLE IF NOT EXISTS UsuarioMensaje(
	IDUsuario int,
	IDMensaje int,
	PRIMARY KEY(IDUsuario, IDMensaje),
	CONSTRAINT FK_UsuarioMensaje_Us FOREIGN KEY(IDUsuario) REFERENCES Usuario(IDUsuario),
	CONSTRAINT FK_UsuarioMensaje_Mensaje FOREIGN KEY(IDMensaje) REFERENCES Mensaje(IDMensaje)
);

CREATE TABLE IF NOT EXISTS MensajeNotificaciones(
	IDMensaje INT,
	IDNotificacion int,
	PRIMARY KEY(IDMensaje, IDNotificacion),
	CONSTRAINT FK_MensajeNotificaciones_Msj FOREIGN KEY(IDMensaje) references Mensaje(IDMensaje),
	CONSTRAINT FK_MensajeNotificaciones_Noti FOREIGN KEY(IDNotificacion) references Notificaciones(IDNotificacion)
);
