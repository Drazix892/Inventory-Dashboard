import { Router, type IRouter } from "express";
import { inventoryItems, type InventoryItem } from "../data/inventory";

const router: IRouter = Router();

/**
 * GET /api/inventory
 *
 * Returns the full list of inventory items.
 *
 * TODO (Build solutions that match real business needs):
 *   The Operations team has asked for the ability to filter the inventory
 *   list. Add support for the following query parameters:
 *     - ?priority=high|medium|low   -> filter by priority
 *     - ?minStock=<number>          -> only items with stock >= minStock
 *     - ?search=<text>              -> case-insensitive name search
 *   Right now only a very basic `priority` filter is implemented and it
 *   does not validate the input.
 *
 * TODO (Improve internal software):
 *   Add pagination (limit / offset) once the dataset grows beyond a few
 *   dozen items so the dashboard does not have to render everything.
 */
router.get("/inventory", (req, res) => {
  let items: InventoryItem[] = inventoryItems;

  // Basic, incomplete filtering — improve me!
  const priority = req.query["priority"];
  if (typeof priority === "string") {
    items = items.filter((item) => item.priority === priority);
  }

  // TODO: handle ?minStock and ?search here.

  res.json({ items });
});

export default router;
