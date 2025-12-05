import { Request, Response } from "express";
import { userServices } from "./user.service";

const createUser = async (req: Request, res: Response) => {
  try {
    const result = await userServices.createUser(req.body);

    res.status(200).json({
      success: true,
      message: "New Data Inserted Successfully!!",
      data: result.rows[0]
    })
  }
  catch (error: any) {
    res.status(400).json({
      success: false,
      message: error.message
    })
  }
};

const getUsers = async (req: Request, res: Response) => {

  try {
    const result = await userServices.getUsers();

    res.status(200).json({
      success: true,
      message: "All users retrived successfully!!",
      data: result.rows
    })
  }
  catch (error: any) {
    res.status(500).json({
      success: false,
      message: error.message,
      details: error
    })
  }
};

const getSingleUser = async (req: Request, res: Response) => {
  const id = req.params.id;

  try {
    const result = await userServices.getSingleUser(id as string);

    if (result.rows.length === 0) {
      res.status(404).json({
        success: false,
        message: "User Not Found"
      });
    }

    else {
      res.status(200).json({
        success: true,
        message: "Single user found",
        data: result.rows[0]
      })
    }
  }
  catch (error: any) {
    res.status(500).json({
      success: false,
      message: error.message
    })
  }
};

const updateSingleUser = async (req: Request, res: Response) => {
  const id = req.params.id;
  const { name, email } = req.body;

  try {
    const result = await userServices.updateSingleUser(name, email, id as string);

    if (result.rows.length === 0) {
      res.status(404).json({
        success: false,
        message: "User Not Found"
      });
    }

    else {
      res.status(200).json({
        success: true,
        message: "User Updated successfully!!",
        data: result.rows
      })
    }
  }
  catch (error: any) {
    res.status(500).json({
      success: false,
      message: error.message
    })
  }
};

const deleteUser = async (req: Request, res: Response) => {
  const id = req.params.id;
  try {
    const result = await userServices.deleteUser(id as string);

    if (result.rowCount === 0) {
      res.status(404).json({
        success: false,
        message: "User Not Found"
      });
    }

    else {
      res.status(200).json({
        success: true,
        message: "User Deleted successfully!!",
        data: null
      })
    }
  }
  catch (error: any) {
    res.status(500).json({
      success: false,
      message: error.message
    })
  }
}

export const userControllers = {
  createUser,
  getUsers,
  getSingleUser,
  updateSingleUser,
  deleteUser
}