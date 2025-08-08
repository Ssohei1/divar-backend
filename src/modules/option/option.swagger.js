/**
 * @swagger
 * tags:
 *  name: Option
 *  description: Option module and routes
 */
/**
 * @swagger
 *  components:
 *      schemas:
 *          CreateOption:
 *              type: object
 *              required:
 *                  - title
 *                  -   key
 *                  -   type
 *                  -   category
 *              properties:
 *                  title:
 *                      type: string
 *                  key:
 *                      type: string 
 *                  category:
 *                      type: string
 *                  guid:
 *                      type: string
 *                  required:
 *                      type: boolean
 *                  type:
 *                      type: string
 *                      enum:
 *                          -   number
 *                          -   string
 *                          -   array
 *                          -   boolean
 *                  enum:
 *                      type: array
 *                      items:
 *                          type: string
 *          UpdateOption:
 *              type: object
 *              properties:
 *                  title:
 *                      type: string
 *                  key:
 *                      type: string 
 *                  category:
 *                      type: string
 *                  guid:
 *                      type: string
 *                  required:
 *                      type: boolean
 *                  type:
 *                      type: string
 *                      enum:
 *                          -   number
 *                          -   string
 *                          -   array
 *                          -   boolean
 *                  enum:
 *                      type: array
 *                      items:
 *                          type: string 
 */
/**
 * @swagger
 * /option:
 *  post:
 *      summary: create new option for category
 *      tags:
 *          - Option
 *      requestBody:
 *          content:
 *              application/x-www-form-urlencoded:
 *                  schema:
 *                      $ref: '#/components/schemas/CreateOption'
 *              application/josn:
 *                  schema:
 *                      $ref: '#/components/schemas/CreateOption'
 *      responses:
 *          201:
 *              description: created        
 */
/**
 * @swagger
 * /option/{id}:
 *  put:
 *      summary: update option by id
 *      tags:
 *          - Option
 *      parameters:
 *          -   in: path
 *              name: id
 *      requestBody:
 *          content:
 *              application/x-www-form-urlencoded:
 *                  schema:
 *                      $ref: '#/components/schemas/UpdateOption'
 *              application/josn:
 *                  schema:
 *                      $ref: '#/components/schemas/UpdateOption'
 *      responses:
 *          201:
 *              description: created        
 */
/**
 * @swagger
 * /option/by-category/{categoryId}:
 *  get:
 *      summary: get all options of category
 *      tags:
 *          -   Option
 *      parameters:
 *          -   in: path        
 *              name: categoryId
 *              type: string
 *      responses:
 *          200: 
 *              description: successfully
 */
/**
 * @swagger
 * /option/by-category-slug/{slug}:
 *  get:
 *      summary: get all options of category
 *      tags:
 *          -   Option
 *      parameters:
 *          -   in: path        
 *              name: slug
 *              type: string
 *      responses:
 *          200: 
 *              description: successfully
 */
/**
 * @swagger
 * /option/{id}:
 *  get:
 *      summary: get option by id
 *      tags:
 *          -   Option
 *      parameters:
 *          -   in: path        
 *              name: id
 *              type: string
 *      responses:
 *          200: 
 *              description: successfully
 */
/**
 * @swagger
 * /option/{id}:
 *  delete:
 *      summary: delete option by id
 *      tags: 
 *          -   Option
 *      parameters:
 *          - in: path
 *            name: id
 *            type: string
 *      responses:
 *          200:
 *              description: deleted successfully    
 */
/**
 * @swagger
 * /option:
 *  get:
 *      summary: get all options
 *      tags: 
 *          - Option
 *      responses:
 *          200:
 *              description: successfully        
 */