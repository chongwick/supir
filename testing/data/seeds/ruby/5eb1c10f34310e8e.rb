    [ [["a"],       "!80``\n"],
      [["ab"],      "\"86(`\n"],
      [["abc"],     "#86)C\n"],
      [["abcd"],    "$86)C9```\n"],
      [["abcde"],   "%86)C9&4`\n"],
      [["abcdef"],  "&86)C9&5F\n"],
      [["abcdefg"], "'86)C9&5F9P``\n"],
    ].should be_computed_by(:pack, "u")
