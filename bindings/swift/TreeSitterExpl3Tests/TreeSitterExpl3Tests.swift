import XCTest
import SwiftTreeSitter
import TreeSitterExpl3

final class TreeSitterExpl3Tests: XCTestCase {
    func testCanLoadGrammar() throws {
        let parser = Parser()
        let language = Language(language: tree_sitter_expl3())
        XCTAssertNoThrow(try parser.setLanguage(language),
                         "Error loading Expl3 grammar")
    }
}
