const express = require("express");
const cors = require("cors");
const fs = require("fs");
const path = require("path");
require("dotenv").config();

const app = express();

const PORT = process.env.PORT || 5000;
const ADMIN_KEY =
    process.env.ADMIN_KEY || "ECOVUS_CHANGE_THIS_SECRET";

const DATA_DIR = path.join(__dirname, "data");
const DATA_FILE = path.join(DATA_DIR, "leads.json");


/* =========================================================
   MIDDLEWARE
========================================================= */

app.use(cors());

app.use(
    express.json({
        limit: "1mb"
    })
);


/* =========================================================
   CREATE DATA DIRECTORY / FILE
========================================================= */

function ensureDataFile() {

    if (!fs.existsSync(DATA_DIR)) {

        fs.mkdirSync(DATA_DIR, {
            recursive: true
        });

    }

    if (!fs.existsSync(DATA_FILE)) {

        fs.writeFileSync(
            DATA_FILE,
            "[]",
            "utf8"
        );

    }
}

ensureDataFile();


/* =========================================================
   READ LEADS
========================================================= */

function readLeads() {

    try {

        const data = fs.readFileSync(
            DATA_FILE,
            "utf8"
        );

        const leads = JSON.parse(data);

        return Array.isArray(leads)
            ? leads
            : [];

    } catch (error) {

        console.error(
            "Error reading leads:",
            error
        );

        return [];

    }
}


/* =========================================================
   WRITE LEADS
========================================================= */

function writeLeads(leads) {

    fs.writeFileSync(
        DATA_FILE,
        JSON.stringify(
            leads,
            null,
            2
        ),
        "utf8"
    );

}


/* =========================================================
   CLEAN INPUT
========================================================= */

function clean(value) {

    if (
        value === undefined ||
        value === null
    ) {

        return "";

    }

    return String(value)
        .trim()
        .slice(0, 5000);

}


/* =========================================================
   GENERATE LEAD ID
========================================================= */

function generateID() {

    return (
        Date.now().toString(36) +
        "-" +
        Math.random()
            .toString(36)
            .substring(2, 10)
    );

}


/* =========================================================
   GENERATE ECOVUS REFERENCE
========================================================= */

function generateReference() {

    const randomNumber =
        Math.floor(
            100000 +
            Math.random() * 900000
        );

    return `ECO-${randomNumber}`;

}


/* =========================================================
   HEALTH CHECK
========================================================= */

app.get(
    "/api/health",
    (req, res) => {

        res.json({

            success: true,

            service: "Ecovus API",

            status: "online",

            timestamp:
                new Date().toISOString()

        });

    }
);


/* =========================================================
   CREATE NEW LEAD
========================================================= */

app.post(
    "/api/leads",
    (req, res) => {

        const body = req.body || {};


        /* ---------------------------------------------
           VALIDATION
        --------------------------------------------- */

        if (
            !body.fullName ||
            !clean(body.fullName)
        ) {

            return res.status(400).json({

                success: false,

                message:
                    "Full name is required."

            });

        }


        if (
            !body.email &&
            !body.phone
        ) {

            return res.status(400).json({

                success: false,

                message:
                    "Please provide an email address or phone number."

            });

        }


        if (
            !body.service ||
            !clean(body.service)
        ) {

            return res.status(400).json({

                success: false,

                message:
                    "Please select a service."

            });

        }


        /* ---------------------------------------------
           READ EXISTING LEADS
        --------------------------------------------- */

        const leads = readLeads();


        const now = new Date();


        /* ---------------------------------------------
           CREATE LEAD
        --------------------------------------------- */

        const lead = {

            id:
                generateID(),

            reference:
                generateReference(),

            fullName:
                clean(body.fullName),

            company:
                clean(body.company),

            email:
                clean(body.email),

            phone:
                clean(body.phone),

            location:
                clean(body.location),

            service:
                clean(body.service),

            projectType:
                clean(body.projectType),

            budget:
                clean(body.budget),

            timeline:
                clean(body.timeline),

            contactMethod:
                clean(body.contactMethod),

            description:
                clean(body.description),

            status:
                "New",

            notes:
                "",

            date:
                now.toISOString()
                    .slice(0, 10),

            time:
                now.toTimeString()
                    .slice(0, 5),

            createdAt:
                now.toISOString(),

            updatedAt:
                now.toISOString()

        };


        /* ---------------------------------------------
           SAVE
        --------------------------------------------- */

        leads.push(lead);

        writeLeads(leads);


        console.log("");
        console.log(
            "===================================="
        );
        console.log(
            "       NEW ECOVUS ENQUIRY"
        );
        console.log(
            "===================================="
        );
        console.log(
            "Reference:",
            lead.reference
        );
        console.log(
            "Client:",
            lead.fullName
        );
        console.log(
            "Service:",
            lead.service
        );
        console.log(
            "===================================="
        );
        console.log("");


        /* ---------------------------------------------
           RESPONSE
        --------------------------------------------- */

        res.status(201).json({

            success: true,

            message:
                "Your enquiry has been received successfully.",

            reference:
                lead.reference,

            lead: {

                id:
                    lead.id,

                reference:
                    lead.reference,

                status:
                    lead.status

            }

        });

    }
);


/* =========================================================
   ADMIN AUTHENTICATION
========================================================= */

function requireAdmin(
    req,
    res,
    next
) {

    const suppliedKey =
        req.headers["x-admin-key"];


    if (
        !suppliedKey ||
        suppliedKey !== ADMIN_KEY
    ) {

        return res.status(401).json({

            success: false,

            message:
                "Unauthorized. Invalid admin key."

        });

    }


    next();

}


/* =========================================================
   GET ALL LEADS
========================================================= */

app.get(
    "/api/leads",
    requireAdmin,
    (req, res) => {

        const leads = readLeads();


        res.json({

            success: true,

            count:
                leads.length,

            leads:
                leads

        });

    }
);


/* =========================================================
   GET SINGLE LEAD
========================================================= */

app.get(
    "/api/leads/:id",
    requireAdmin,
    (req, res) => {

        const leads = readLeads();


        const lead =
            leads.find(
                item =>
                    item.id ===
                    req.params.id
            );


        if (!lead) {

            return res.status(404).json({

                success: false,

                message:
                    "Lead not found."

            });

        }


        res.json({

            success: true,

            lead:
                lead

        });

    }
);


/* =========================================================
   UPDATE LEAD
========================================================= */

app.patch(
    "/api/leads/:id",
    requireAdmin,
    (req, res) => {

        const leads = readLeads();


        const index =
            leads.findIndex(
                item =>
                    item.id ===
                    req.params.id
            );


        if (index === -1) {

            return res.status(404).json({

                success: false,

                message:
                    "Lead not found."

            });

        }


        const allowedFields = [

            "status",

            "notes",

            "company",

            "location",

            "budget",

            "timeline",

            "contactMethod"

        ];


        allowedFields.forEach(
            field => {

                if (
                    req.body[field] !==
                    undefined
                ) {

                    leads[index][field] =
                        clean(
                            req.body[field]
                        );

                }

            }
        );


        leads[index].updatedAt =
            new Date().toISOString();


        writeLeads(leads);


        res.json({

            success: true,

            message:
                "Lead updated successfully.",

            lead:
                leads[index]

        });

    }
);


/* =========================================================
   DELETE LEAD
========================================================= */

app.delete(
    "/api/leads/:id",
    requireAdmin,
    (req, res) => {

        const leads = readLeads();


        const index =
            leads.findIndex(
                item =>
                    item.id ===
                    req.params.id
            );


        if (index === -1) {

            return res.status(404).json({

                success: false,

                message:
                    "Lead not found."

            });

        }


        const deletedLead =
            leads.splice(
                index,
                1
            )[0];


        writeLeads(leads);


        res.json({

            success: true,

            message:
                "Lead deleted successfully.",

            reference:
                deletedLead.reference

        });

    }
);


/* =========================================================
   API 404
========================================================= */

app.use(
    (req, res) => {

        res.status(404).json({

            success: false,

            message:
                "API endpoint not found."

        });

    }
);


/* =========================================================
   ERROR HANDLER
========================================================= */

app.use(
    (
        error,
        req,
        res,
        next
    ) => {

        console.error(
            "Server error:",
            error
        );


        res.status(500).json({

            success: false,

            message:
                "Internal server error."

        });

    }
);


/* =========================================================
   START ECOVUS SERVER
========================================================= */

app.listen(
    PORT,
    () => {

        console.log("");
        console.log(
            "===================================="
        );
        console.log(
            "          ECOVUS API SERVER"
        );
        console.log(
            "===================================="
        );
        console.log(
            `Server running on port ${PORT}`
        );
        console.log(
            `http://localhost:${PORT}`
        );
        console.log(
            `Health check: http://localhost:${PORT}/api/health`
        );
        console.log(
            "===================================="
        );
        console.log("");

    }
);