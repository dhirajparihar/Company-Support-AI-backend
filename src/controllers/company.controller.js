import { getAllCompanies as getAllCompaniesService, findCompanyByName, createCompany } from "../services/company.service.js";
import { AIResponse } from "../services/ai.service.js";

export const getAllCompanies = async (req, res) => {
    try {
        const page = Number(req.query.page) || 1;
        const limit = Number(req.query.limit) || 10;
        const search = req.query.search;

        const result = await getAllCompaniesService(limit, page, search);

        res.json({
            success: true,
            message: "Companies fetched successfully",
            ...result
        });
    }
    catch (error) {
        console.log(error);
        res.status(500).json({ message: error.message });
    }
};

export const searchCompany = async (req, res) => {
    try {
        const name = req.params.name;
        const company = await findCompanyByName(name);

        if (!company || company.length === 0) {
            const aiResponse = await AIResponse(name);

            // Save to database if AI response is successful
            if (aiResponse.success && aiResponse.data) {
                try {
                    await createCompany(aiResponse.data);
                    console.log(`Saved company "${name}" to database from AI response`);
                } catch (saveError) {
                    console.error("Error saving AI response to database:", saveError);
                }
            }

            return res.json(aiResponse);
        }

        return res.json({
            success: true,
            source: "database",
            data: company[0]
        });
    }
    catch (error) {
        console.log(error);
        res.status(500).json({ message: error.message });
    }
}

