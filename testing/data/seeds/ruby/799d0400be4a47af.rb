# frozen_string_literal: true
BLOB = ("a" * 500).b.freeze
String.new(capacity: 512) << BLOB
