import { Job } from "../models/job.model.js";
import { Application } from "../models/application.model.js";
import { Company } from "../models/company.model.js";
// admin job post karega.
export const postJob = async (req, res) => {
    try {
        const { title, description, requirements, salary, location, jobType, experience, position, companyId } = req.body;
        const userId = req.id;
        if (!title || !description || !requirements || !salary || !location || !jobType || !experience || !position || !companyId) {
            return res.status(400).json({
                message: "Something is missing.",
                success: false
            });
        };

        const normalizedRequirements = Array.isArray(requirements)
            ? requirements.map(item => String(item).trim()).filter(Boolean)
            : String(requirements)
                .split(",")
                .map(item => item.trim())
                .filter(Boolean);

        const company = await Company.findOne({ _id: companyId, userId });
        if (!company) {
            return res.status(403).json({
                message: "You can only post jobs for your own company.",
                success: false
            });
        }

        const job = await Job.create({
            title,
            description,
            requirements: normalizedRequirements,
            salary: Number(salary),
            location,
            jobType,
            experienceLevel: experience,
            position,
            company: companyId,
            created_by: userId
        });
        return res.status(201).json({
            message: "New job created successfully.",
            job,

            success: true
        });
    } catch (error) {
        console.log(error);
        return res.status(error.name === "CastError" ? 400 : 500).json({
            message: error.name === "CastError" ? "Invalid company id." : "Unable to create job.",
            success: false
        });
    }
}
// student ke liye
export const getAllJobs = async (req, res) => {
    try {
        const keyword = typeof req.query.keyword === "string" ? req.query.keyword.trim() : "";
        let query = {};

        if (keyword) {
            const escapedKeyword = keyword.replace(/[.*+?^${}()|[\]\\]/g, "\\$&");
            const searchPattern = new RegExp(escapedKeyword, "i");
            const matchingCompanies = await Company.find({ name: searchPattern }).select("_id");
            const matchingFields = [
                { title: searchPattern },
                { requirements: searchPattern },
                { location: searchPattern },
                { jobType: searchPattern },
            ];

            if (matchingCompanies.length > 0) {
                matchingFields.push({
                    company: { $in: matchingCompanies.map(company => company._id) }
                });
            }

            query = { $or: matchingFields };
        }

        const jobs = await Job.find(query).populate({
            path: "company"
        }).sort({ createdAt: -1 });
        if (!jobs) {
            return res.status(404).json({
                message: "Jobs not found.",
                success: false
            });
        };
        return res.status(200).json({
            jobs,
            success: true
        })
    } catch (error) {
        console.log(error);
        return res.status(500).json({
            message: "Unable to load jobs.",
            success: false
        });
    }
}

// student ke liye
export const getJobById = async (req, res) => {
    try {
        const jobId = req.params.id;
        const job = await Job.findById(jobId).populate("company");
        if (!job) {
            return res.status(404).json({
                message: "Jobs not found.",
                success: false
            });
        };
        const isApplied = await Application.exists({ job: jobId, applicant: req.id });
        return res.status(200).json({ job, isApplied: Boolean(isApplied), success: true });
    } catch (error) {
        console.log(error);
        return res.status(error.name === "CastError" ? 400 : 500).json({
            message: error.name === "CastError" ? "Invalid job id." : "Unable to load job details.",
            success: false
        });
    }
}

// Admin kitne job create kiya hai abhi tak.
export const getAdminJobs = async (req, res) => {
    try {
        const adminId = req.id;
        const companies = await Company.find({ userId: adminId }).select("_id");
        const companyIds = companies.map(company => company._id);
        const jobs = await Job.find({
            $or: [
                { created_by: adminId },
                { company: { $in: companyIds } }
            ]
        })
            .populate("company")
            .populate("applications")
            .sort({ createdAt: -1 });
        return res.status(200).json({
            jobs,
            success: true
        });
    } catch (error) {
        console.log(error);
        return res.status(500).json({
            message: "Unable to load admin jobs.",
            success: false
        });
    }
}

