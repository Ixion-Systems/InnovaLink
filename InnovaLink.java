package innovalink;

import io.javalin.Javalin;
import java.sql.*;
import org.json.JSONObject;

/**
 *
 * @author Usuario
 */
public class InnovaLink {
    
    public static void main(String[] args) {
        Javalin app = Javalin.create(config -> {
            config.enableCorsForAllOrigins(); 
        }).start(8080);

        // --- ENDPOINT DE LOGIN ---
        app.post("/login", ctx -> {
            JSONObject json = new JSONObject(ctx.body());
            String usuario = json.getString("username");
            String clave = json.getString("password");

            String url = "jdbc:mariadb://localhost:3306/InnovaLink";
            String userDB = "root";
            String passDB = "1234";

            boolean loginExitoso = false;
            int idRolEncontrado = 0; // Variable para guardar el rol real

            try (Connection conn = DriverManager.getConnection(url, userDB, passDB)) {
                // Asegurate que sp_LoginUniversal devuelva las columnas "success" e "idRol"
                String sql = "{CALL sp_LoginUniversal(?, ?)}"; 
                CallableStatement stmt = conn.prepareCall(sql);
                stmt.setString(1, usuario);
                stmt.setString(2, clave);

                ResultSet rs = stmt.executeQuery();
                if (rs.next()) {
                    loginExitoso = rs.getBoolean("success");
                    // Extraemos el idRol que devuelve el procedimiento
                    if (loginExitoso) {
                        idRolEncontrado = rs.getInt("idRol"); 
                    }
                }
            } catch (SQLException e) {
                e.printStackTrace();
            }

            if (loginExitoso) {
                // Enviamos el JSON con el éxito y el ROL real
                ctx.result("{\"success\": true, \"idRol\": " + idRolEncontrado + "}");
            } else {
                ctx.status(401).result("{\"success\": false}");
            }
        });

        // --- ENDPOINT DE REGISTRO (Agregado para el Sign Up) ---
            app.post("/registro", ctx -> {
            JSONObject json = new JSONObject(ctx.body());
            String nombre = json.getString("nombre");
            String clave = json.getString("password");
            int idRol = json.getInt("idRol"); // Recibe 1 o 2 desde el JS

            String url = "jdbc:mariadb://localhost:3306/InnovaLink";
            String userDB = "root";
            String passDB = "1234";

            boolean registroExitoso = false;

            // Determinamos la tabla según el ID de Rol
            // 1 = Emprendedor, 2 = Usuario
            String tablaDestino = (idRol == 1) ? "Emprendedor" : "Usuario";

            // Armamos la query con la tabla correspondiente
            // Importante: Usamos los nombres de columnas de tu script SQL (Nombre, FechaRegistro, Contrasena, idRol)
            String query = "INSERT INTO " + tablaDestino + " (Nombre, FechaRegistro, Contrasena, idRol) VALUES (?, CURDATE(), ?, ?)";

            try (Connection conn = DriverManager.getConnection(url, userDB, passDB);
                 PreparedStatement pstmt = conn.prepareStatement(query)) {

                pstmt.setString(1, nombre);
                pstmt.setString(2, clave);
                pstmt.setInt(3, idRol);

                int filasAfectadas = pstmt.executeUpdate();
                if (filasAfectadas > 0) {
                    registroExitoso = true;
                }
            } catch (SQLException e) {
                e.printStackTrace();
                ctx.status(500).result("Error de base de datos: " + e.getMessage());
                return;
            }

            if (registroExitoso) {
                System.out.println("Registrado en tabla " + tablaDestino + ": " + nombre);
                ctx.status(201).result("Registro exitoso en " + tablaDestino);
            } else {
                ctx.status(400).result("No se pudo completar el registro");
            }
        });
    }
}