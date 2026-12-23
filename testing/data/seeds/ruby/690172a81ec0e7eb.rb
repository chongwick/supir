# frozen_string_literal: true
BLOB = ("a" * 500).b.freeze
"".b << BLOB
