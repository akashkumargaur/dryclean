-- Step 1: Add store_id column as nullable temporarily
ALTER TABLE `orders` ADD COLUMN `store_id` INT NULL;

-- Step 2: Fill existing orders with a valid store_id
-- Replace 1 with a real store ID from your `stores` table
UPDATE `orders` SET `store_id` = 1;

-- Step 3: Make store_id NOT NULL now that all rows have a value
ALTER TABLE `orders` MODIFY COLUMN `store_id` INT NOT NULL;

-- Step 4: (Optional) Add foreign key constraint if not automatically added
ALTER TABLE `orders`
ADD CONSTRAINT `orders_store_id_fkey`
FOREIGN KEY (`store_id`) REFERENCES `stores`(`id`);
