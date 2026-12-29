package tree_sitter_expl3_test

import (
	"testing"

	tree_sitter "github.com/tree-sitter/go-tree-sitter"
	tree_sitter_expl3 "github.com/NvimTeX/tree-sitter-expl3/bindings/go"
)

func TestCanLoadGrammar(t *testing.T) {
	language := tree_sitter.NewLanguage(tree_sitter_expl3.Language())
	if language == nil {
		t.Errorf("Error loading Expl3 grammar")
	}
}
