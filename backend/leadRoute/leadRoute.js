import pool from "../database_folder/db.js";
import express from 'express'
const leadrouter = express.Router();

leadrouter.post('/',async (req,res)=>{
    try {
        if(!req.body){
            return res.status(400).json({ message: "Request body is missing" });
        }
        const {name , phone , source , status} = req.body;
        if(!name || !phone || !source ) {
             return res.status(400).send({ message: "Required fields missing"});
        }

        const cleanedPhone = phone.toString().trim();

        if (!/^\d{10}$/.test(cleanedPhone)) {
            return res.status(400).json({
                message: "Phone number must be exactly 10 digits"
            });
        }
        
        const allowedSource = [
            "Call",
            "WhatsApp",
            "Field"
        ];

        //Checking source value is from allowtedSource
        if (!allowedSource.includes(source)) {
            return res.status(400).json({
                message: "Invalid source value"
            });
        }
        let result ;
        if(status){

            const allowedStatus = [
            "Interested",
            "Not Interested",
            "Converted"
            ];

            //Checking given status is from allowedStatus
            if (!allowedStatus.includes(status)) {
                return res.status(400).json({
                    message: "Invalid status value"
                });
            }

            const query = `
            INSERT INTO leads (name, phone, source, status)
            VALUES ($1, $2, $3, $4)
            RETURNING *;
            `;
            const values = [name, phone, source, status];

            result = await pool.query(query, values);
        }
        else{
            const query = `
            INSERT INTO leads (name, phone, source)
            VALUES ($1, $2, $3)
            RETURNING *;
            `;
            const values = [name, phone, source];

            result = await pool.query(query, values);
        }
        
        res.status(201).json({
            message: "Lead added successfully",
            lead: result.rows[0]
        });

        } catch (error) {
            console.error(error);
            res.status(500).json({ message: error.message });
        }
});

leadrouter.get('/',async (req,res)=>{
    try {
        const query = `
        SELECT * FROM leads
        ORDER BY id DESC;
        `;

        const result = await pool.query(query);

        res.status(200).json({
            total: result.rows.length,
            leads: result.rows
        });
        
        
    } catch (error) {
        res.status(500).json({
            message: error.message
        });
    }
})

leadrouter.patch('/update_status',async (req,res)=>{
    try {
        if(!req.body){
        return res.status(400).json({ message: "Request body is missing" });
        }
        const {status,id} = req.body;
        if(!status || !id) {
            if(!status && !id)
                return res.status(400).json({ message :"Status and Id fields are missing"});
            else if(!status)
                return res.status(400).json({ message : "Status field is missing"});
            else 
                return res.status(400).json({ message : "Id field is missing"});
        }

        //Checking given id is integer or not
        if (isNaN(id)) {
            return res.status(400).json({
                message: "Invalid lead ID"
            });
        }

        const allowedStatus = [
            "Interested",
            "Not Interested",
            "Converted"
        ];

        //Checking given status is from allowedStatus
        if (!allowedStatus.includes(status)) {
            return res.status(400).json({
                message: "Invalid status value"
            });
        }

        const query = `
            UPDATE leads
            SET status = $1
            WHERE id = $2
            RETURNING *;
            `;
        const values = [status, id];

        const result = await pool.query(query, values);

        //checking lead with given id  exist or not in table
        if (result.rows.length === 0) {
            return res.status(404).json({
                message: "Lead not found"
            });
        }

        res.status(200).json({
            message: "Lead status updated",
            lead: result.rows[0]
        });

    } catch (error) {
        res.status(500).json({
            message: error.message
        });
    }    
  }
)

leadrouter.delete('/delete/:id',async (req,res)=>{
    try {
        const {id} = req.params;

        if(!id){
            return res.status(400).json({ message : "Id field is missing"});
        }

        if(isNaN(id)){
            return res.status(400).json({
                message: "Invalid lead ID"
            });
        }

        const query = `
            DELETE FROM leads
            WHERE id = $1
            RETURNING *;
        `;
        const result = await pool.query(query,[id]);

        if (result.rows.length === 0) {
            return res.status(404).json({
                message: "Lead not found"
        });
        }
        res.status(200).json({
            message: "Lead deleted successfully",
            deletedLead: result.rows[0]
            });
    } catch (error) {
        res.status(500).json({
            message: error.message
        });
    }
})

//Route for dashboard
leadrouter.get("/dashboard", async (req, res) => {
    try {

        const totalQuery = `
            SELECT COUNT(*) AS total FROM leads;
        `;

        const interestedQuery = `
            SELECT COUNT(*) AS interested
            FROM leads
            WHERE status = 'Interested';
        `;

        const notInterestedQuery = `
            SELECT COUNT(*) AS not_interested
            FROM leads
            WHERE status = 'Not Interested';
        `;

        const convertedQuery = `
            SELECT COUNT(*) AS converted
            FROM leads
            WHERE status = 'Converted';
        `;

        const totalResult = await pool.query(totalQuery);

        const interestedResult = await pool.query(interestedQuery);

        const notInterestedResult = await pool.query(notInterestedQuery);

        const convertedResult = await pool.query(convertedQuery);

        res.status(200).json({
            totalLeads: totalResult.rows[0].total,
            interested: interestedResult.rows[0].interested,
            notInterested:
                notInterestedResult.rows[0].not_interested,
            converted: convertedResult.rows[0].converted,
        });

    } catch (error) {
        res.status(500).json({
            message: error.message
        });
    }
});
export default leadrouter;


