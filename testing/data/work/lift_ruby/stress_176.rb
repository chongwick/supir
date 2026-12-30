SEQ_TOLERATED = [
    TypeError, ArgumentError, NameError, IndexError, RangeError, FrozenError, RegexpError, EncodingError,
    ZeroDivisionError
].freeze
def __copy(value)
    Array === value || Hash === value ? value.dup : value
end
def __js_true(value)
    case value
    when nil, false, "" then false
    when Integer, Float then value != 0 && value == value
    else true
    end
end
def __php_true(value)
    case value
    when nil, false, "", "0", [], {} then false
    when Integer, Float then value != 0
    else true
    end
end
def __num(value)
    case value
    when Integer, Float then value
    when true then 1
    when String
        value = value[0, 64]
        value.include?(".") ? value.to_f : value.to_i
    else 0
    end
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
def __store(object, key, value)
    case object
    when nil, true, false, Numeric, Symbol, String then value
    when Array then Integer === key ? value : __prop_set(object, key, value)
    else __prop_set(object, key, value)
    end
rescue *SEQ_TOLERATED
    value
end
v15 = nil
v1 = 0
v3 = 0
while true
    if __js_true(v1)
        v15 = ->() do
            return v15
            while true
                v58 = [1, 2, 3]
                v59 = v58.shift()
                v62 = v59
                puts(3)
                v54 = nil
                if v54
                    v62 = (v59 < 3)
                end
                break unless v62
                puts(3)
            end
        end
        next
    end
    Object.define_method(:f_14) do |*|
        v13 = 5
        return v1
    end
    v40 = (!__php_true(1))
    puts(v40)
    v41 = nil
    v24 = { v41 => 1 }
    v25 = __copy(v24)
    v28 = (((v25 ||= {})["k"] = 2) rescue __store(v25, "k", 2))
    break unless __js_true(v28)
    puts(1)
    v39 = nil
    v1 = (v41 + v39)
    break
    v3 = (v3 + 1 rescue __num(v3) + 1)
end
puts(2)
