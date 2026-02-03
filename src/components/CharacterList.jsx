import characters from "../data/characters";
import CharacterCard from "./CharacterCard";

function CharacterList() {
  return (
    <div className="row g-4">
      {characters.map((character) => (
        <div
          className="col-12 col-sm-6 col-md-4 col-lg-3"
          key={character.id}
        >
          <CharacterCard
            name={character.name}
            role={character.role}
            image={character.image}
          />
        </div>
      ))}
    </div>
  );
}

export default CharacterList;
