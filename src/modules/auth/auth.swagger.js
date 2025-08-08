// in tag hast
/**
 * @swagger
 * tags:
 *  name: Auth
 *  description: Auth module and Routes
 */

// in defenation hast
/**
 * @swagger
 * components:
 *      schemas:
 *          SendOtp:
 *              type: object
 *              required:
 *                  -   mobile
 *              properties:
 *                  mobile:
 *                      type: string
 *          CheckOtp:
 *              type: object
 *              required:
 *                  -   mobile
 *                  -   code
 *              properties:
 *                  mobile:
 *                      type: string
 *                  code:
 *                      type: string
 */

// in endpoint hast
/**
 * @swagger
 * 
 * /auth/send-otp:
 *  post:
 *      summary: login with otp
 *      tags:
 *          -   Auth
 *      requestBody:
 *          content:
 *              application/x-www-form-urlencoded:
 *                  schema: 
 *                      $ref: '#/components/schemas/SendOtp'
 *              application/json:
 *                  schema: 
 *                      $ref: '#/components/schemas/SendOtp'
 *      responses:
 *          200:
 *              description: 'success'
 *                   
 */

/**
 * @swagger
 * 
 * /auth/check-otp:
 *  post:
 *      summary: check otp for login
 *      tags:
 *          -   Auth
 *      requestBody:
 *          content:
 *              application/x-www-form-urlencoded:
 *                  schema: 
 *                      $ref: '#/components/schemas/CheckOtp'
 *              application/json:
 *                  schema: 
 *                      $ref: '#/components/schemas/CheckOtp'
 *      responses:
 *          200:
 *              description: 'success'
 *                   
 */
/**
 * @swagger
 * 
 * /auth/logout:
 *  get:
 *      summary: logout account
 *      tags:
 *          -   Auth
 *      responses:
 *          200:
 *              description: 'success'
 *                   
 */
