DELIMITER $$

-- -----------------------------------------------------
-- STORED PROCEDURE 1: Login de Usuario y Division de Roles
-- -----------------------------------------------------
DROP PROCEDURE IF EXISTS sp_LoginUniversal $$

CREATE PROCEDURE sp_LoginUniversal(IN p_nombre VARCHAR(100), IN p_contrasena VARCHAR(50))
BEGIN
    DECLARE v_id INT;
    DECLARE v_idRol INT;

    SELECT IDUsuario, idRol INTO v_id, v_idRol
    FROM Usuario
    WHERE Nombre = p_nombre AND Contrasena = p_contrasena;

    IF v_id IS NULL THEN
        SELECT IDEmprendedor, idRol INTO v_id, v_idRol
        FROM Emprendedor
        WHERE Nombre = p_nombre AND Contrasena = p_contrasena;
    END IF;

    IF v_id IS NOT NULL THEN
        SELECT TRUE AS success, v_id AS id, v_idRol AS idRol, 'Acceso concedido' AS mensaje;
    ELSE
        SELECT FALSE AS success, NULL AS id, NULL AS idRol, 'Credenciales incorrectas' AS mensaje;
    END IF;
END $$


-- -----------------------------------------------------
-- STORED PROCEDURE 2: Registro de Usuario
-- -----------------------------------------------------
DROP PROCEDURE IF EXISTS sp_RegistrarUsuario $$

CREATE PROCEDURE sp_RegistrarUsuario(IN p_nombre VARCHAR(100), IN p_contrasena VARCHAR(50), IN p_idRol INT)
BEGIN
    IF p_idRol = 1 THEN
        -- Verificamos si ya existe en su propia tabla
        IF EXISTS (SELECT 1 FROM Emprendedor WHERE Nombre = p_nombre) THEN
            SIGNAL SQLSTATE '45000' SET MESSAGE_TEXT = 'El nombre ya está registrado como Emprendedor';
            
        -- Verificamos si existe en la tabla contraria con la MISMA contraseña
        ELSEIF EXISTS (SELECT 1 FROM Usuario WHERE Nombre = p_nombre AND Contrasena = p_contrasena) THEN
            SIGNAL SQLSTATE '45000' SET MESSAGE_TEXT = 'Este nombre ya existe como Usuario. Debes usar una contraseña distinta para tu cuenta de Emprendedor.';
            
        -- Insercion
        ELSE
            INSERT INTO Emprendedor (Nombre, FechaRegistro, Contrasena, idRol)
            VALUES (p_nombre, CURDATE(), p_contrasena, 1);
            
            SELECT 'Registro exitoso como Emprendedor' AS Mensaje, TRUE as success;
        END IF;

    ELSEIF p_idRol = 2 THEN
        -- 1. Verificamos si ya existe en su propia tabla
        IF EXISTS (SELECT 1 FROM Usuario WHERE Nombre = p_nombre) THEN
            SIGNAL SQLSTATE '45000' SET MESSAGE_TEXT = 'El nombre ya está registrado como Usuario';
            
        -- Verificamos si existe en la tabla contraria con la MISMA contraseña
        ELSEIF EXISTS (SELECT 1 FROM Emprendedor WHERE Nombre = p_nombre AND Contrasena = p_contrasena) THEN
            SIGNAL SQLSTATE '45000' SET MESSAGE_TEXT = 'Este nombre ya existe como Emprendedor. Debes usar una contraseña distinta para tu cuenta de Usuario.';
            
        -- Insercion
        ELSE
            INSERT INTO Usuario (Nombre, FechaRegistro, Contrasena, idRol)
            VALUES (p_nombre, CURDATE(), p_contrasena, 2);
            
            SELECT 'Registro exitoso como Usuario' AS Mensaje, TRUE as success;
        END IF;

    ELSE
        SIGNAL SQLSTATE '45000' SET MESSAGE_TEXT = 'Rol no reconocido por el sistema';
    END IF;

END $$

DELIMITER ;