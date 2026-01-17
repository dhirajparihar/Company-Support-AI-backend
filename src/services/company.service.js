import Company from "../models/company.model.js";

export const getAllCompanies = async (limit, page, search) => {
    const query = {};
    if (search) {
        query.name = { $regex: search, $options: "i" }
    }

    const skip = (page - 1) * limit;

    const data = await Company.find(query).skip(skip).limit(limit);

    const total = await Company.countDocuments(query);

    return {
        data,
        pagination: {
            total,
            page,
            limit,
            totalPages: Math.ceil(total / limit)
        }
    }
};

export const findCompanyByName = async (name) => {
    const data = await Company.find({ name: { $regex: name, $options: "i" } });
    return data;
};

export const createCompany = async (companyData) => {
    return await Company.create(companyData);
};
