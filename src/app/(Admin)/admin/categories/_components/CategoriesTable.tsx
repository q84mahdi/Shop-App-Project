import { categoriesTHeads } from "@/constants/tableHeads";
import CategoryRow from "./CategoryRow";
import { Category } from "@/types/categoryTypes";

interface CategoriesTableProps {
  categories: Category[];
}

function CategoriesTable({ categories }: CategoriesTableProps) {
  return (
    <div className="table__layout">
      <table>
        <thead>
          <tr>
            {categoriesTHeads.map((item) => (
              <th key={item.id} className="table__th whitespace-nowrap">
                <span>{item.label}</span>
              </th>
            ))}
          </tr>
        </thead>

        <tbody>
          {categories.map((category, index) => (
            <CategoryRow key={index} category={category} index={index} />
          ))}
        </tbody>
      </table>
    </div>
  );
}
export default CategoriesTable;
