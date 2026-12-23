    message = "\u{dc}bersicht"
    begin
      begin
        raise message
      rescue => e
        raise "\n#{e.message}"
      end
    rescue => e
    end
    assert_include(e.full_message, message)
