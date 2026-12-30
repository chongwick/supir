def __assert(actual, *expected)
    expected.empty? ? !!actual : !!(actual == expected[0])
rescue StandardError, SystemStackError
    false
end
def __clean(name)
    clean = name.to_s.scrub("_").tr("^A-Za-z0-9_", "_")
    clean.empty? || clean.match?(/\A[0-9]/) ? "_#{clean}" : clean
end
def __prop_set(object, name, value)
    if Hash === object || (Array === object && Integer === name)
        object[name] = value
    elsif object.respond_to?("#{name}=")
        object.public_send("#{name}=", value)
    elsif !object.frozen?
        object.instance_variable_set(:"@#{__clean(name)}", value)
    end
    value
end
begin
    v3 = nil
    v4 = nil
    v2 = IO.pipe()
    v30 = :abc
    v30, v4 = *v2
    v7 = __prop_set(v3, "nonblock", (-9223372036854775808))
    v9 = v4.write("abc")
    begin
        v35 = RubyVM::InstructionSequence.compile(v4)
    rescue Exception => v37
    end
    v11 = IO::Buffer.new(5)
    v15 = v11.read(v3, 0, 256)
    v16 = __assert(v15, nil)
ensure
    v23 = v3&.close()
    v24 = v4&.close()
end
