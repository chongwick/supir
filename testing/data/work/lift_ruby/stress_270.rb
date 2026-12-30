SEQ_TOLERATED = [
    TypeError, ArgumentError, NameError, IndexError, RangeError, FrozenError, RegexpError, EncodingError,
    ZeroDivisionError
].freeze
def __js_true(value)
    case value
    when nil, false, "" then false
    when Integer, Float then value != 0 && value == value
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
def __append(object, value)
    if Hash === object
        object[(object.keys.grep(Integer).max || -1) + 1] = value
    elsif object.respond_to?(:<<)
        object << value
    end
    value
rescue *SEQ_TOLERATED
    value
end
v1 = 0
while true
    v53 = StandardError.new("again")
    v50 = (v53 < 3)
    if v50
        v56 = nil
        raise(v56)
    end
    break unless __js_true(v56)
    v1 = (v1 + 1 rescue __num(v1) + 1)
    v6 = 0
    redo
    break
    while __js_true([v6, (v6 = (v6 + 1 rescue __num(v6) + 1))][0])
        v11 = (v6 == v53)
        if v11
            nxt_2 = true
            break
            brk_2 = true
            break
        else
            if __js_true(4)
                brk_2 = true
                break
            end
        end
        v19 = v6
        v6 = (v6 + 1 rescue __num(v6) + 1)
    end
    if brk_2
        brk_2 = false
        break
    end
    if nxt_2
        nxt_2 = false
        next
    end
    v1 = (v1 + 1 rescue __num(v1) + 1)
end
puts(0)
v63 = nil
v40 = v63
v63 = (v63 + 1 rescue __num(v63) + 1)
v40 += 1
v48 = v40
v36 = __append((v48 ||= []), 2)
v46 = (v36 < 3)
v38 = nil
puts(v46, v38)
