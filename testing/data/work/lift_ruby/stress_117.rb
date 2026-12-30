SEQ_TOLERATED = [
    TypeError, ArgumentError, NameError, IndexError, RangeError, FrozenError, RegexpError, EncodingError,
    ZeroDivisionError
].freeze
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
def __store(object, key, value)
    case object
    when nil, true, false, Numeric, Symbol, String then value
    when Array then Integer === key ? value : __prop_set(object, key, value)
    else __prop_set(object, key, value)
    end
rescue *SEQ_TOLERATED
    value
end
def __put(object, key, value)
    object[key] = value
rescue StandardError
    __store(object, key, value)
end
v5 = [1, 2, 3, 4]
v6 = nil
v7 = nil
v8 = nil
v78 = nil
v49 = "b"
v78, v49, *v8 = *v5
v46 = ["d", "a", 2]
v54 = __put((v46 ||= {}), [], 9)
v7, v54 = *9
puts(Float::NAN, v7, v8)
