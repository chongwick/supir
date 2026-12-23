# frozen_string_literal: true
BLOB = ("a" * 500).b.freeze
String.new(BLOB, encoding: Encoding::UTF_8)
