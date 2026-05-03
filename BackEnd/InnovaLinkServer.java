package innovalink.server;

import io.javalin.Javalin;
import java.sql.*;
import org.json.JSONObject;

//Servidor principal de InnovaLink.
public class InnovaLinkServer {
    
    public static void main(String[] args) {
        // Inicia servidor puerto 8080.
        Javalin app = Javalin.create(config -> {
            config.enableCorsForAllOrigins(); 
        }).start(8080);

        //Iniciar Sesion
        app.post("/login", ctx -> {
            // Lee credenciales del JSON.
            JSONObject json = new JSONObject(ctx.body());
            String usuario = json.getString("username");
            String clave = json.getString("password");

            // Credenciales de base de datos.
            String url = "jdbc:mariadb://localhost:3306/InnovaLink";
            String userDB = "root";
            String passDB = "1234";

            boolean loginExitoso = false;
            int idRolEncontrado = 0; 

            // Conecta a base de datos.
            try (Connection conn = DriverManager.getConnection(url, userDB, passDB)) {
                // Llama al Stored Procedure.
                String sql = "{CALL sp_LoginUniversal(?, ?)}"; 
                CallableStatement stmt = conn.prepareCall(sql);
                
                // Asigna usuario y contraseña.
                stmt.setString(1, usuario);
                stmt.setString(2, clave);

                // Ejecuta consulta a BD.
                ResultSet rs = stmt.executeQuery();
                
                if (rs.next()) {
                    // Lee resultado y rol.
                    loginExitoso = rs.getBoolean("success");
                    if (loginExitoso) {
                        idRolEncontrado = rs.getInt("idRol"); 
                    }
                }
            } catch (SQLException e) {
                e.printStackTrace();
            }

            // Envía respuesta al frontend.
            if (loginExitoso) {
                ctx.result("{\"success\": true, \"idRol\": " + idRolEncontrado + "}");
            } else {
                ctx.status(401).result("{\"success\": false}");
            }
        });

        app.post("/registro", ctx -> {
            // Extrae datos del JSON.
            JSONObject json = new JSONObject(ctx.body());
            String nombre = json.getString("nombre");
            String clave = json.getString("password");
            int idRol = json.getInt("idRol"); 

            // Credenciales de base de datos.
            String url = "jdbc:mariadb://localhost:3306/InnovaLink";
            String userDB = "root";
            String passDB = "1234";

            boolean registroExitoso = false;
            String mensajeServidor = "";

            // Prepara llamada al SP.
            String sql = "{CALL sp_RegistrarUsuario(?, ?, ?)}";

            // Conecta a base de datos.
            try (Connection conn = DriverManager.getConnection(url, userDB, passDB);
                 CallableStatement stmt = conn.prepareCall(sql)) {

                // Asigna parámetros al SP.
                stmt.setString(1, nombre);
                stmt.setString(2, clave);
                stmt.setInt(3, idRol);

                // Ejecuta y lee resultados.
                boolean tieneResultados = stmt.execute();
                
                if (tieneResultados) {
                    ResultSet rs = stmt.getResultSet();
                    if (rs.next()) {
                        // Lee respuesta del SP.
                        registroExitoso = rs.getBoolean("success");
                        mensajeServidor = rs.getString("Mensaje");
                    }
                }
            } catch (SQLException e) {
                e.printStackTrace();
                // Envía error del SIGNAL.
                ctx.status(400).result(e.getMessage());
                return;
            }

            // Responde éxito o error.
            if (registroExitoso) {
                System.out.println("Registro SP exitoso: " + nombre); 
                ctx.status(201).result(mensajeServidor);
            } else {
                ctx.status(400).result("No se pudo completar el registro");
            }
        });
    }
}